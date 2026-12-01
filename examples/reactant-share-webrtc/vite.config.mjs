import { mergeConfig } from 'vite';
import shared from '../vite.config.mjs';

// The browser distribution includes the stream and crypto shims used by simple-peer.
export default mergeConfig(shared, {
  resolve: { alias: { 'simple-peer': 'simple-peer/simplepeer.min.js' } },
});
