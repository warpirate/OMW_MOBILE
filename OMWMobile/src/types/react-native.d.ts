// Type declarations for React Native modules without built-in TypeScript support

declare module 'react-native-vector-icons/MaterialIcons' {
  import {Component} from 'react';
  import {TextProps} from 'react-native';

  interface IconProps extends TextProps {
    name: string;
    size?: number;
    color?: string;
  }

  class Icon extends Component<IconProps> {}
  export default Icon;
}

declare module 'react-native-linear-gradient' {
  import {Component} from 'react';
  import {ViewProps} from 'react-native';

  interface LinearGradientProps extends ViewProps {
    colors: string[];
    start?: {x: number; y: number};
    end?: {x: number; y: number};
    locations?: number[];
  }

  class LinearGradient extends Component<LinearGradientProps> {}
  export default LinearGradient;
}

declare module 'react-native-splash-screen' {
  interface SplashScreen {
    show(): void;
    hide(): void;
  }
  const SplashScreen: SplashScreen;
  export default SplashScreen;
}

declare module 'react-native-offline' {
  export interface NetworkProviderProps {
    children: React.ReactNode;
    pingTimeout?: number;
    pingServerUrl?: string;
    shouldPing?: boolean;
    pingInterval?: number;
    pingOnlyIfOffline?: boolean;
    pingInBackground?: boolean;
    httpMethod?: 'HEAD' | 'OPTIONS';
    customHeaders?: object;
  }
  
  export const NetworkProvider: React.FC<NetworkProviderProps>;
  export function useNetInfo(): {isConnected: boolean | null};
}

declare module 'react-native-code-push' {
  interface CodePushOptions {
    checkFrequency?: number;
    installMode?: number;
    minimumBackgroundDuration?: number;
    mandatoryInstallMode?: number;
    deploymentKey?: string;
  }
  
  function codePush(options?: CodePushOptions): <P>(Component: React.ComponentType<P>) => React.ComponentType<P>;
  export default codePush;
  
  export const CheckFrequency: {
    ON_APP_START: number;
    ON_APP_RESUME: number;
    MANUAL: number;
  };
  
  export const InstallMode: {
    IMMEDIATE: number;
    ON_NEXT_RESTART: number;
    ON_NEXT_RESUME: number;
    ON_NEXT_SUSPEND: number;
  };
}

declare module 'react-native-toast-message' {
  interface ToastConfig {
    type: string;
    position?: 'top' | 'bottom';
    text1?: string;
    text2?: string;
    visibilityTime?: number;
    autoHide?: boolean;
    topOffset?: number;
    bottomOffset?: number;
    onShow?: () => void;
    onHide?: () => void;
    onPress?: () => void;
  }

  interface Toast {
    show: (config: ToastConfig) => void;
    hide: () => void;
  }

  const Toast: Toast;
  export default Toast;
}

declare module '@react-native-firebase/messaging' {
  export interface RemoteMessage {
    messageId?: string;
    data?: {[key: string]: string};
    notification?: {
      title?: string;
      body?: string;
      android?: {
        channelId?: string;
        smallIcon?: string;
        color?: string;
        pressAction?: {id: string};
      };
      ios?: {
        badge?: string;
        sound?: string;
      };
    };
    from?: string;
    to?: string;
    collapseKey?: string;
    messageType?: string;
    ttl?: number;
    sentTime?: number;
  }

  interface FirebaseMessagingModule {
    getToken(): Promise<string>;
    requestPermission(): Promise<number>;
    onMessage(listener: (message: RemoteMessage) => void): () => void;
    onNotificationOpenedApp(listener: (message: RemoteMessage) => void): () => void;
    getInitialNotification(): Promise<RemoteMessage | null>;
    subscribeToTopic(topic: string): Promise<void>;
    unsubscribeFromTopic(topic: string): Promise<void>;
    setBackgroundMessageHandler(handler: (message: RemoteMessage) => Promise<any>): void;
  }

  const messaging: () => FirebaseMessagingModule;
  export default messaging;
}

declare module 'notifee' {
  interface NotificationAndroid {
    channelId: string;
    smallIcon?: string;
    largeIcon?: string;
  }

  interface Notification {
    id?: string;
    title?: string;
    body?: string;
    android?: NotificationAndroid;
  }

  interface NotifeeModule {
    displayNotification(notification: Notification): Promise<void>;
    createChannel(channel: any): Promise<string>;
    requestPermission(): Promise<any>;
  }

  const notifee: NotifeeModule;
  export default notifee;
}

declare module 'react-native-geolocation-service' {
  export interface Position {
    coords: {
      latitude: number;
      longitude: number;
      accuracy: number;
      altitude?: number;
      heading?: number;
      speed?: number;
    };
    timestamp: number;
  }
  
  export interface PositionError {
    code: number;
    message: string;
  }
  
  export interface GeolocationOptions {
    timeout?: number;
    maximumAge?: number;
    enableHighAccuracy?: boolean;
    distanceFilter?: number;
    showLocationDialog?: boolean;
    forceRequestLocation?: boolean;
  }
  
  export default class Geolocation {
    static getCurrentPosition(
      successCallback: (position: Position) => void,
      errorCallback?: (error: PositionError) => void,
      options?: GeolocationOptions
    ): void;
    
    static watchPosition(
      successCallback: (position: Position) => void,
      errorCallback?: (error: PositionError) => void,
      options?: GeolocationOptions
    ): number;
    
    static clearWatch(watchId: number): void;
  }
}

declare module 'react-native-permissions' {
  export const PERMISSIONS: {
    ANDROID: {[key: string]: string};
    IOS: {[key: string]: string};
  };

  export const RESULTS: {
    UNAVAILABLE: string;
    DENIED: string;
    LIMITED: string;
    GRANTED: string;
    BLOCKED: string;
  };

  export function request(permission: string): Promise<string>;
  export function check(permission: string): Promise<string>;
  export function openSettings(): Promise<void>;
}

declare module 'react-native-pager-view' {
  import {Component} from 'react';
  import {ViewProps} from 'react-native';

  interface PagerViewProps extends ViewProps {
    initialPage?: number;
    onPageSelected?: (event: {nativeEvent: {position: number}}) => void;
    onPageScroll?: (event: any) => void;
    onPageScrollStateChanged?: (state: string) => void;
  }

  class PagerView extends Component<PagerViewProps> {}
  export default PagerView;
}

declare module 'react-native-splash-screen' {
  interface SplashScreen {
    show(): void;
    hide(): void;
  }

  const SplashScreen: SplashScreen;
  export default SplashScreen;
}

declare module 'react-native-offline' {
  import {Component} from 'react';
  
  interface NetworkProviderProps {
    children: React.ReactNode;
  }

  interface NetworkConsumerProps {
    children: (isConnected: boolean) => React.ReactNode;
  }

  class NetworkProvider extends Component<NetworkProviderProps> {}
  class NetworkConsumer extends Component<NetworkConsumerProps> {}
  
  export {NetworkProvider, NetworkConsumer};
}

declare module 'react-native-code-push' {
  interface CodePushOptions {
    checkFrequency?: number;
    installMode?: number;
    minimumBackgroundDuration?: number;
    mandatoryInstallMode?: number;
    deploymentKey?: string;
  }

  interface CodePush {
    (options?: CodePushOptions): (WrappedComponent: any) => any;
    CheckFrequency: {
      ON_APP_START: number;
      ON_APP_RESUME: number;
      MANUAL: number;
    };
    InstallMode: {
      IMMEDIATE: number;
      ON_NEXT_RESTART: number;
      ON_NEXT_RESUME: number;
      ON_NEXT_SUSPEND: number;
    };
    checkForUpdate(): Promise<any>;
    sync(options?: any): Promise<any>;
  }

  const CodePush: CodePush;
  export default CodePush;
}

declare module 'react-native-config' {
  interface Config {
    [name: string]: string;
  }

  const Config: Config;
  export default Config;
}

declare module 'socket.io-client' {
  interface Socket {
    emit(event: string, ...args: any[]): void;
    on(event: string, callback: (...args: any[]) => void): () => void;
    off(event: string, callback?: (...args: any[]) => void): void;
    connect(): void;
    disconnect(): void;
    connected: boolean;
  }

  export function io(url: string, options?: any): Socket;
}

declare module 'react-native-keychain' {
  interface KeychainOptions {
    service?: string;
    accessGroup?: string;
  }

  interface UserCredentials {
    username: string;
    password: string;
  }

  export function setInternetCredentials(
    server: string,
    username: string,
    password: string,
    options?: KeychainOptions,
  ): Promise<boolean>;

  export function getInternetCredentials(
    server: string,
    options?: KeychainOptions,
  ): Promise<UserCredentials | false>;

  export function resetInternetCredentials(
    server: string,
    options?: KeychainOptions,
  ): Promise<boolean>;
}

declare module 'axios' {
  interface AxiosRequestConfig {
    url?: string;
    method?: string;
    baseURL?: string;
    headers?: any;
    params?: any;
    data?: any;
    timeout?: number;
    responseType?: string;
  }

  interface AxiosResponse<T = any> {
    data: T;
    status: number;
    statusText: string;
    headers: any;
    config: AxiosRequestConfig;
  }

  interface AxiosError {
    config: AxiosRequestConfig;
    code?: string;
    request?: any;
    response?: AxiosResponse;
    isAxiosError: boolean;
  }

  interface AxiosInstance {
    request<T = any>(config: AxiosRequestConfig): Promise<AxiosResponse<T>>;
    get<T = any>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>>;
    post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>>;
    put<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>>;
    patch<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>>;
    delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>>;
    interceptors: {
      request: {
        use(
          onFulfilled?: (value: AxiosRequestConfig) => AxiosRequestConfig | Promise<AxiosRequestConfig>,
          onRejected?: (error: any) => any,
        ): number;
        eject(id: number): void;
      };
      response: {
        use(
          onFulfilled?: (value: AxiosResponse) => AxiosResponse | Promise<AxiosResponse>,
          onRejected?: (error: any) => any,
        ): number;
        eject(id: number): void;
      };
    };
  }

  interface Axios {
    create(config?: AxiosRequestConfig): AxiosInstance;
  }

  const axios: AxiosInstance & Axios;
  export default axios;
}

declare module 'zustand' {
  export function create<T>(createFn: (set: any, get: any) => T): () => T;
}

declare module 'zustand/middleware' {
  export function persist<T>(
    config: (set: any, get: any) => T,
    options: {
      name: string;
      storage?: any;
      partialize?: (state: T) => Partial<T>;
    }
  ): (set: any, get: any) => T;
}

declare module '@react-native-async-storage/async-storage' {
  interface AsyncStorage {
    getItem(key: string): Promise<string | null>;
    setItem(key: string, value: string): Promise<void>;
    removeItem(key: string): Promise<void>;
    clear(): Promise<void>;
    getAllKeys(): Promise<string[]>;
    multiGet(keys: string[]): Promise<[string, string | null][]>;
    multiSet(keyValuePairs: [string, string][]): Promise<void>;
    multiRemove(keys: string[]): Promise<void>;
  }

  const AsyncStorage: AsyncStorage;
  export default AsyncStorage;
}

declare module 'react-hook-form' {
  export interface Control<T = any> {
    register: any;
    handleSubmit: any;
    formState: any;
  }

  export function useForm<T = any>(): {
    control: Control<T>;
    handleSubmit: (fn: (data: T) => void) => (e?: React.BaseSyntheticEvent) => Promise<void>;
    formState: { errors: any };
  };

  export function Controller(props: {
    control: Control;
    name: string;
    render: (props: { field: { onChange: any; onBlur: any; value: any } }) => React.ReactElement;
    rules?: any;
  }): React.ReactElement;
}

declare module 'date-fns' {
  export function format(date: Date | string, formatString: string): string;
}

declare module 'react-native-background-geolocation' {
  interface Location {
    latitude: number;
    longitude: number;
    accuracy: number;
    timestamp: string;
  }

  interface BackgroundGeolocation {
    ready(config: any): Promise<any>;
    start(): Promise<any>;
    stop(): Promise<any>;
    on(event: string, callback: (location: Location) => void): void;
    removeAllListeners(): void;
  }

  const BackgroundGeolocation: BackgroundGeolocation;
  export default BackgroundGeolocation;
}

// Global process declaration for React Native
declare var process: {
  env: {
    [key: string]: string | undefined;
    NODE_ENV: string;
    API_BASE_URL?: string;
    SOCKET_URL?: string;
    FIREBASE_API_KEY?: string;
    FIREBASE_AUTH_DOMAIN?: string;
    FIREBASE_PROJECT_ID?: string;
    FIREBASE_STORAGE_BUCKET?: string;
    FIREBASE_MESSAGING_SENDER_ID?: string;
    FIREBASE_APP_ID?: string;
    GOOGLE_MAPS_API_KEY_IOS?: string;
    GOOGLE_MAPS_API_KEY_ANDROID?: string;
    CODEPUSH_KEY_IOS?: string;
    CODEPUSH_KEY_ANDROID?: string;
  };
};

export {};
