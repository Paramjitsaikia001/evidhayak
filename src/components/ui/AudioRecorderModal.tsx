import { useState, useRef, useEffect } from 'react';
import { ICONS } from '../../constants/icons';

type RecorderState = 'idle' | 'recording' | 'recorded';

interface AudioRecorderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (file: File) => void;
}

export default function AudioRecorderModal({ isOpen, onClose, onSave }: AudioRecorderModalProps) {
  const [recorderState, setRecorderState] = useState<RecorderState>('idle');
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<BlobPart[]>([]);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const audioBlobRef = useRef<Blob | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      // Reset state when closed
      stopRecording();
      setRecorderState('idle');
      setRecordingTime(0);
      setAudioUrl(null);
      audioChunksRef.current = [];
      audioBlobRef.current = null;
    }
  }, [isOpen]);

  useEffect(() => {
    return () => {
      stopRecording();
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
      }
    };
  }, [audioUrl]);

  const startTimer = () => {
    setRecordingTime(0);
    timerRef.current = setInterval(() => {
      setRecordingTime((prev) => prev + 1);
    }, 1000);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        audioBlobRef.current = audioBlob;
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);
        setRecorderState('recorded');
        
        // Stop all tracks
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setRecorderState('recording');
      startTimer();
    } catch (error) {
      console.error('Error accessing microphone:', error);
      alert('Could not access microphone. Please check permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
    }
    stopTimer();
  };

  const handleReRecord = () => {
    setRecorderState('idle');
    setRecordingTime(0);
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
    }
    setAudioUrl(null);
    audioChunksRef.current = [];
    audioBlobRef.current = null;
  };

  const handleUseRecording = () => {
    if (audioBlobRef.current) {
      const file = new File([audioBlobRef.current], `audio_recording_${Date.now()}.webm`, {
        type: 'audio/webm',
      });
      onSave(file);
      onClose();
    }
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  if (!isOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/40 z-50 transition-opacity" 
        onClick={onClose}
      />
      <div className="fixed inset-x-0 bottom-0 z-50 bg-white rounded-t-3xl shadow-xl transform transition-transform duration-300">
        <div className="flex justify-center pt-3 pb-2">
          <div className="w-12 h-1 bg-gray-300 rounded-full" />
        </div>
        
        <div className="px-6 pb-6 pt-2">
          <div className="flex items-center mb-8">
            <div className="w-8 h-8 rounded-full bg-orange-100 text-brand-orange flex items-center justify-center mr-3">
              <ICONS.mic className="text-xl" />
            </div>
            <h2 className="text-lg font-bold text-gray-900">Record Audio</h2>
          </div>

          <div className="flex flex-col items-center justify-center mb-10">
            {recorderState === 'idle' && (
              <div 
                className="w-32 h-32 rounded-full bg-gray-100 flex flex-col items-center justify-center text-gray-500 cursor-pointer hover:bg-gray-200 transition-colors"
                onClick={startRecording}
              >
                <ICONS.mic style={{ fontSize: 40 }} className="mb-2" />
                <span className="text-sm font-medium">Tap to record</span>
              </div>
            )}

            {recorderState === 'recording' && (
              <div 
                className="w-32 h-32 rounded-full bg-orange-50 flex flex-col items-center justify-center text-brand-orange cursor-pointer relative"
                onClick={stopRecording}
              >
                <div className="absolute inset-0 rounded-full border-2 border-brand-orange animate-ping opacity-20"></div>
                <ICONS.mic style={{ fontSize: 40 }} className="mb-2 animate-pulse" />
                <span className="text-sm font-bold">{formatTime(recordingTime)}</span>
              </div>
            )}

            {recorderState === 'recorded' && (
              <div className="flex flex-col items-center w-full">
                <div className="w-32 h-32 rounded-full bg-green-50 flex flex-col items-center justify-center text-green-600 mb-6">
                  <ICONS.checkCircle style={{ fontSize: 48 }} className="mb-2" />
                  <span className="text-sm font-bold">Recording saved</span>
                </div>
                
                {audioUrl && (
                  <div className="w-full bg-orange-50 rounded-full px-4 py-2 flex items-center mb-4">
                    <audio 
                      ref={audioRef} 
                      src={audioUrl} 
                      controls 
                      className="w-full h-10 [&::-webkit-media-controls-panel]:bg-orange-50"
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          {recorderState === 'idle' && (
            <button
              onClick={startRecording}
              className="w-full py-4 rounded-xl font-bold text-white bg-brand-orange hover:bg-orange-600 transition-colors flex items-center justify-center"
            >
              <ICONS.mic className="mr-2" /> Start Recording
            </button>
          )}

          {recorderState === 'recording' && (
            <button
              onClick={stopRecording}
              className="w-full py-4 rounded-xl font-bold text-white bg-red-500 hover:bg-red-600 transition-colors flex items-center justify-center"
            >
              <ICONS.stop className="mr-2" /> Stop Recording
            </button>
          )}

          {recorderState === 'recorded' && (
            <div className="flex space-x-3">
              <button
                onClick={handleReRecord}
                className="flex-1 py-4 rounded-xl font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors flex items-center justify-center"
              >
                <ICONS.replay className="mr-2" /> Re-record
              </button>
              <button
                onClick={handleUseRecording}
                className="flex-1 py-4 rounded-xl font-bold text-white bg-green-600 hover:bg-green-700 transition-colors flex items-center justify-center"
              >
                <ICONS.checkCircle className="mr-2" /> Use Recording
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
