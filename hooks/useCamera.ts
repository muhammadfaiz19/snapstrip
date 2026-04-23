import { useState, useCallback, useRef, useEffect } from 'react';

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
  }, [stopTracks]);

  const getDevices = useCallback(async () => {
    try {
      const allDevices = await navigator.mediaDevices.enumerateDevices();
      const videoDevices = allDevices.filter(d => d.kind === 'videoinput');
      if (mountedRef.current) {
        setDevices(videoDevices);
        if (videoDevices.length > 0 && !activeDeviceId) {
          setActiveDeviceId(videoDevices[0].deviceId);
        }
      }
      return videoDevices;
    } catch (err) {
      console.error('Error listing devices:', err);
      return [];
    }
  }, [activeDeviceId]);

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

  const capturePhoto = useCallback((): string | null => {
    if (videoRef.current && streamRef.current) {
      const canvas = document.createElement('canvas');
      const videoTrack = streamRef.current.getVideoTracks()[0];
      const settings = videoTrack.getSettings();
      
      canvas.width = settings.width || videoRef.current.videoWidth;
      canvas.height = settings.height || videoRef.current.videoHeight;
      
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(videoRef.current, 0, 0);
        return canvas.toDataURL('image/png');
      }
    }
    return null;
  }, []);

  const retryCamera = useCallback(async () => {
    const granted = await requestPermission();
    if (granted) {
      await startCamera();
    }
  }, [requestPermission, startCamera]);

  useEffect(() => {
    mountedRef.current = true;
    getDevices();
    
    return () => {
      mountedRef.current = false;
      stopTracks();
    };
  }, [getDevices, stopTracks]);

  return {
    videoRef, status, error, devices, activeDeviceId, stream,
    requestPermission, startCamera, stopCamera, switchCamera, capturePhoto, retryCamera
  };
};
