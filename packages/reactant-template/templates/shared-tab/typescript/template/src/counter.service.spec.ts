import { beforeEach, describe, expect, test } from 'vitest';
import { testBed } from 'reactant';
import { CounterService } from './counter.service';

describe('CounterService', () => {
  let module: CounterService;

  beforeEach(() => {
    module = testBed({
      main: CounterService,
      modules: [],
    }).instance;
  });

  test('should be created', () => {
    expect(module instanceof CounterService).toBeTruthy();
  });
});
