test('base "createApp" function', async () => {
  const { default: example } = await import('../src/createApp.ts?doctest');
  await example();
});
