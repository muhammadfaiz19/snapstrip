/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useCallback, useRef, useEffect, useMemo } from 'react';

export type CameraStatus = 'idle' | 'requesting' | 'active' | 'error';

export interface CameraError {
  type: 'permission-denied' | 'permission-dismissed' | 'not-readable' | 'not-found' | 'timeout' | 'unknown';
  message: string;
  helpText: string;
}

export const useCamera = () => {
  const [status, setStatus] = useState<CameraStatus>('idle');
  const [error, setError] = useState<CameraError | null>(null);
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [activeDeviceId, setActiveDeviceId] = useState<string>('');
  const [stream, setStream] = useState<MediaStream | null>(null);
  // Status sesi jepret otomatis - dibagikan ke StudioWizard agar panel bawah tidak
  // tertutup/bergeser selama sesi "Mulai Sesi" berjalan di mobile.
  const [isSessionRunning, setIsSessionRunning] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const mountedRef = useRef<boolean>(true);

  const stopTracks = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => {
        track.stop();
        track.enabled = false;
      });
      streamRef.current = null;
    }
  }, []);

  const stopCamera = useCallback(() => {
    stopTracks();
    setStream(null);
    setStatus('idle');
    setIsSessionRunning(false);
  }, [stopTracks]);

  const getDevices = useCallback(async () => {
    try {
      const allDevices = await navigator.mediaDevices.enumerateDevices();
      const videoDevices = allDevices.filter(d => d.kind === 'videoinput');
      if (mountedRef.current) {
        setDevices(videoDevices);
        // Use functional update to avoid dependency on activeDeviceId
        setActiveDeviceId(prev => prev || (videoDevices.length > 0 ? videoDevices[0].deviceId : ''));
      }
      return videoDevices;
    } catch (err) {
      console.error('Error listing devices:', err);
      return [];
    }
  }, []); // Stable dependency array

  const requestPermission = useCallback(async (): Promise<boolean> => {
    setStatus('requesting');
    setError(null);
    try {
      const tempStream = await navigator.mediaDevices.getUserMedia({ video: true });
      tempStream.getTracks().forEach(t => t.stop());
      await getDevices(); 
      return true;
    } catch (err: any) {
      if (!mountedRef.current) return false;
      
      let camError: CameraError;
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        camError = {
          type: 'permission-denied',
          message: 'Akses Kamera Diblokir',
          helpText: 'Klik ikon gembok 🔒 di URL browser, ubah Camera ke "Allow", lalu klik Coba Lagi.'
        };
      } else if (err.name === 'NotReadableError' || err.name === 'TrackStartError') {
        camError = {
          type: 'not-readable',
          message: 'Kamera Sedang Digunakan',
          helpText: 'Tutup aplikasi lain (Zoom, Teams, dll) yang mungkin sedang menggunakan kamera.'
        };
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        camError = {
          type: 'not-found',
          message: 'Kamera Tidak Ditemukan',
          helpText: 'Pastikan modul kamera terpasang dengan benar atau gunakan fitur Upload.'
        };
      } else {
        camError = {
          type: 'permission-dismissed',
          message: 'Gagal Memperoleh Izin',
          helpText: 'Kami butuh izin akses kamera untuk memulai sesi photobooth.'
        };
      }
      setError(camError);
      setStatus('error');
      return false;
    }
  }, [getDevices]);

  const startCamera = useCallback(async (deviceId?: string) => {
    if (!mountedRef.current) return;
    
    setStatus('requesting');
    setError(null);
    const targetId = deviceId || activeDeviceId;

    // IMPORTANT: Stop previous tracks BEFORE requesting new ones to avoid "Device in use" error
    stopTracks();
    setStream(null);

    const tryConstraint = async (constraints: MediaStreamConstraints): Promise<MediaStream | null> => {
      try {
        return await navigator.mediaDevices.getUserMedia(constraints);
      } catch (e) {
        console.error("Constraint failed:", constraints, e);
        return null;
      }
    };

    // Tier 1: Ideal HD
    let mediaStream = await tryConstraint({
      video: targetId ? { deviceId: { exact: targetId }, width: { ideal: 1280 }, height: { ideal: 720 } } : { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } }
    });

    // Tier 2: Basic Device ID
    if (!mediaStream && targetId) {
      mediaStream = await tryConstraint({ video: { deviceId: { exact: targetId } } });
    }

    // Tier 3: Absolute Minimum
    if (!mediaStream) {
      mediaStream = await tryConstraint({ video: true });
    }

    if (!mountedRef.current) {
      if (mediaStream) mediaStream.getTracks().forEach(t => t.stop());
      return;
    }

    if (mediaStream) {
      streamRef.current = mediaStream;
      setStream(mediaStream);
      
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      
      setStatus('active');
    } else {
      setError({
        type: 'timeout',
        message: 'Kamera Gagal Dimulai',
        helpText: 'Hardware kamera lambat merespons. Cabut/pasang ulang kamera atau restart browser.'
      });
      setStatus('error');
    }
  }, [activeDeviceId, stopTracks]);

  const switchCamera = useCallback(async (deviceId: string) => {
    setActiveDeviceId(deviceId);
    await startCamera(deviceId);
  }, [startCamera]);

  // Default hitung mundur 3 detik - user bisa ubah ke 0/5/10 dari panel step kamera.
  const [selectedCountdown, setSelectedCountdown] = useState<number>(3);
  const [currentCountdown, setCurrentCountdown] = useState<number>(0);
  const [isCounting, setIsCounting] = useState(false);
  const [showFlash, setShowFlash] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const isMirrored = useMemo(() => {
    if (!stream) return true;
    const track = stream.getVideoTracks()[0];
    if (track) {
      const settings = track.getSettings();
      // Mirroring should only happen for front cameras (facingMode: 'user')
      // Back cameras are explicitly 'environment'. If undefined, we default to front/mirrored for photobooth style.
      return settings.facingMode !== 'environment';
    }
    return true;
  }, [stream]);

  const performCapture = useCallback((): string | null => {
    setIsCounting(false);
    setShowFlash(true);
    setTimeout(() => setShowFlash(false), 150);
    
    if (videoRef.current && streamRef.current) {
      const canvas = document.createElement('canvas');
      const videoTrack = streamRef.current.getVideoTracks()[0];
      const settings = videoTrack.getSettings();
      
      canvas.width = settings.width || videoRef.current.videoWidth;
      canvas.height = settings.height || videoRef.current.videoHeight;
      
      const ctx = canvas.getContext('2d');
      if (ctx) {
        if (isMirrored) {
          ctx.translate(canvas.width, 0);
          ctx.scale(-1, 1);
        }
        ctx.drawImage(videoRef.current, 0, 0);
        
        // Konfirmasi singkat saja agar tidak menumpuk dengan countdown berikutnya.
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 600);
        
        return canvas.toDataURL('image/png');
      }
    }
    return null;
  }, [isMirrored]);

  const handleCaptureClick = useCallback((onCapture?: (photo: string) => void) => {
    if (status !== 'active' || isCounting) return;

    if (selectedCountdown > 0) {
      setIsCounting(true);
      setCurrentCountdown(selectedCountdown);
      
      timerRef.current = setInterval(() => {
        let isDone = false;
        setCurrentCountdown(prev => {
          if (prev <= 1) {
            isDone = true;
            return 0;
          }
          return prev - 1;
        });

        if (isDone) {
          if (timerRef.current) clearInterval(timerRef.current);
          const photo = performCapture();
          if (photo && onCapture) {
            onCapture(photo);
          }
        }
      }, 1000);
    } else {
      const photo = performCapture();
      if (photo && onCapture) {
        onCapture(photo);
      }
    }
  }, [status, isCounting, selectedCountdown, performCapture]);

  const retryCamera = useCallback(async () => {
    const granted = await requestPermission();
    if (granted) {
      await startCamera();
    }
  }, [requestPermission, startCamera]);

  useEffect(() => {
    mountedRef.current = true;
    
    // Wrap in timeout to push the async fetch out of the synchronous render tick,
    // which resolves the 'cascading render' warning.
    const timer = setTimeout(() => {
      getDevices();
    }, 0);
    
    return () => {
      mountedRef.current = false;
      clearTimeout(timer);
      stopTracks();
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [getDevices, stopTracks]);

  return {
    videoRef, status, error, devices, activeDeviceId, stream,
    requestPermission, startCamera, stopCamera, switchCamera, 
    capturePhoto: performCapture, retryCamera, getDevices,
    selectedCountdown, setSelectedCountdown, currentCountdown, isCounting, handleCaptureClick,
    showFlash, showSuccess, isMirrored, isSessionRunning, setIsSessionRunning
  };
};
