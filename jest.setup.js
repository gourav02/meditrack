import 'react-native-gesture-handler/jestSetup';



jest.mock('@react-native-firebase/auth', () => {
    return () => ({
        onAuthStateChanged: jest.fn(),
        signInWithEmailAndPassword: jest.fn(),
        createUserWithEmailAndPassword: jest.fn(),
        signOut: jest.fn(),
    });
});

jest.mock('@react-native-firebase/firestore', () => {
    return () => ({
        collection: jest.fn(() => ({
            doc: jest.fn(() => ({
                set: jest.fn(),
                get: jest.fn(),
                update: jest.fn(),
                delete: jest.fn(),
                collection: jest.fn(),
            })),
        })),
    });
});

jest.mock('@react-native-firebase/app', () => {
    return {
        app: jest.fn(),
    };
});

jest.mock('@notifee/react-native', () => ({
    createChannel: jest.fn(),
    requestPermission: jest.fn(),
    createTriggerNotification: jest.fn(),
    cancelAllNotifications: jest.fn(),
    AndroidImportance: {
        HIGH: 4,
    },
    TriggerType: {
        TIMESTAMP: 0,
    },
    RepeatFrequency: {
        DAILY: 0,
    },
}));

jest.mock('react-native-vision-camera', () => ({
    Camera: {
        getAvailableCameraDevices: jest.fn(),
    },
    useCameraDevice: jest.fn(),
    useCameraPermission: jest.fn(() => ({ hasPermission: true, requestPermission: jest.fn() })),
}));

jest.mock('@react-native-ml-kit/text-recognition', () => ({
    recognize: jest.fn(),
}));

jest.mock('react-native-mmkv', () => ({
    MMKV: jest.fn().mockImplementation(() => ({
        set: jest.fn(),
        getString: jest.fn(),
        getNumber: jest.fn(),
        getBoolean: jest.fn(),
        delete: jest.fn(),
        getAllKeys: jest.fn(),
        clearAll: jest.fn(),
    })),
}));
