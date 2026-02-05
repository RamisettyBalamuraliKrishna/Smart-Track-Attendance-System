
import { User, Period, AttendanceRecord, ClassGroup } from '../types';
import { STORAGE_KEYS } from '../constants';

const STORAGE_KEYS_EXT = {
  ...STORAGE_KEYS,
  GROUPS: 'smart_track_groups',
  DEVICE_FINGERPRINT: 'smart_track_hw_id'
};

export const storage = {
  getUsers: (): User[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]'),
  saveUsers: (users: User[]) => localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users)),
  
  getPeriods: (): Period[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.PERIODS) || '[]'),
  savePeriods: (periods: Period[]) => localStorage.setItem(STORAGE_KEYS.PERIODS, JSON.stringify(periods)),
  
  getAttendance: (): AttendanceRecord[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.ATTENDANCE) || '[]'),
  saveAttendance: (records: AttendanceRecord[]) => localStorage.setItem(STORAGE_KEYS.ATTENDANCE, JSON.stringify(records)),
  
  getGroups: (): ClassGroup[] => JSON.parse(localStorage.getItem(STORAGE_KEYS_EXT.GROUPS) || '[]'),
  saveGroups: (groups: ClassGroup[]) => localStorage.setItem(STORAGE_KEYS_EXT.GROUPS, JSON.stringify(groups)),

  getCurrentUser: (): User | null => JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER) || 'null'),
  setCurrentUser: (user: User | null) => localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user)),

  getDeviceFingerprint: (): string => {
    let fp = localStorage.getItem(STORAGE_KEYS_EXT.DEVICE_FINGERPRINT);
    if (!fp) {
      // Create a unique browser/device profile
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl');
      const debugInfo = gl?.getExtension('WEBGL_debug_renderer_info');
      const renderer = debugInfo ? gl?.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) : 'unknown';
      const screenProfile = `${window.screen.width}x${window.screen.height}x${window.screen.colorDepth}`;
      
      const rawId = `${renderer}-${screenProfile}-${navigator.userAgent}`;
      fp = `ST-${btoa(rawId).slice(0, 12).toUpperCase()}`;
      localStorage.setItem(STORAGE_KEYS_EXT.DEVICE_FINGERPRINT, fp);
    }
    return fp;
  },

  generateId: (): string => {
    try {
      if (typeof crypto !== 'undefined' && crypto.randomUUID) {
        return crypto.randomUUID();
      }
    } catch (e) {}
    return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
  }
};
