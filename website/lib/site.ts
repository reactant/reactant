export const repository = 'https://github.com/reactant/reactant';
export const siteUrl = 'https://reactant.js.org';

export const siteDescription =
  'A framework for building modular React applications with dependency injection, typed state, and cross-tab synchronization.';

export function asset(path: `/${string}`) {
  return (process.env.NEXT_PUBLIC_BASE_PATH ?? '') + path;
}
