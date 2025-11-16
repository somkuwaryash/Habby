/**
 * Navigation type definitions for type-safe routing
 * Define route parameters for each screen in your app
 */

/**
 * Root Stack Navigator parameter list
 */
export type RootStackParamList = {
  '(tabs)': undefined;
  details: {
    id?: string;
    title?: string;
  };
};

/**
 * Tab Navigator parameter list
 */
export type TabParamList = {
  index: undefined;
  profile: undefined;
  settings: undefined;
};

/**
 * Example of how to use these types with navigation:
 * 
 * import { useRouter } from 'expo-router';
 * 
 * const router = useRouter();
 * router.push({ pathname: '/details', params: { id: '123', title: 'Example' } });
 */
