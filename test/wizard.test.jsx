import { describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach } from 'vitest';
import React from 'react';
import Wizard from '../src';

afterEach(cleanup);

const Step = ({ index }) => <p>content of step {index}</p>;

const makeSteps = (overrides = []) =>
  [0, 1, 2].map((i) => ({
    title: `Step ${i + 1}`,
    component: Step,
    ...overrides[i],
  }));

const visible = (text) => {
  const el = screen.getByText(text);
  return el.closest('div[style]').style.display !== 'none';
};

describe('Wizard with the default renderer', () => {
  it('renders one tab per step and shows only the start step', () => {
    render(<Wizard steps={makeSteps()} onFinish={() => {}} />);

    expect(screen.getByText(/Step 1/)).toBeTruthy();
    expect(screen.getByText(/Step 3/)).toBeTruthy();
    expect(visible('content of step 0')).toBe(true);
    expect(visible('content of step 1')).toBe(false);
  });

  it('starts at the step given by `start`', () => {
    render(<Wizard start={1} steps={makeSteps()} onFinish={() => {}} />);

    expect(visible('content of step 0')).toBe(false);
    expect(visible('content of step 1')).toBe(true);
  });

  it('moves forward and back with the navigation buttons', () => {
    render(<Wizard steps={makeSteps()} onFinish={() => {}} />);

    fireEvent.click(screen.getByText('Próximo'));
    expect(visible('content of step 1')).toBe(true);

    fireEvent.click(screen.getByText('Anterior'));
    expect(visible('content of step 0')).toBe(true);
  });

  it('does not leave an invalid step', () => {
    const steps = makeSteps([{ valid: false }]);
    render(<Wizard steps={steps} onFinish={() => {}} />);

    // The default renderer disables "next" while the step is invalid.
    expect(screen.getByText('Próximo').disabled).toBe(true);
    expect(visible('content of step 0')).toBe(true);
  });

  it('treats a validator returning errors as invalid and passes them to the step', () => {
    const Probe = ({ errors }) => (
      <p>errors: {Object.keys(errors).join(',')}</p>
    );
    const steps = [
      { title: 'A', component: Probe, valid: () => ({ name: 'required' }) },
      { title: 'B', component: Step },
    ];
    render(<Wizard steps={steps} onFinish={() => {}} />);

    expect(screen.getByText('errors: name')).toBeTruthy();
    expect(screen.getByText('Próximo').disabled).toBe(true);
  });

  it('calls onFinish with the state of every step, by index and by label', () => {
    const onFinish = vi.fn();
    const steps = [
      { title: 'A', label: 'first', component: Step, state: { a: 1 } },
      { title: 'B', component: Step, state: { b: 2 } },
    ];
    render(<Wizard steps={steps} onFinish={onFinish} />);

    fireEvent.click(screen.getByText('Próximo'));
    fireEvent.click(screen.getByText('Concluir'));

    expect(onFinish).toHaveBeenCalledTimes(1);
    expect(onFinish).toHaveBeenCalledWith({
      0: { a: 1 },
      first: { a: 1 },
      1: { b: 2 },
    });
  });

  it('skips steps whose `active` function returns false', () => {
    const steps = makeSteps([{}, { active: () => false }]);
    render(<Wizard steps={steps} onFinish={() => {}} />);

    fireEvent.click(screen.getByText('Próximo'));
    expect(visible('content of step 2')).toBe(true);
  });
});

describe('Wizard with a custom renderer', () => {
  it('delegates the markup to the renderer functions', () => {
    const renderer = {
      wiz: (tabs, content, nav) => (
        <main>
          {tabs}
          {content}
          {nav}
        </main>
      ),
      tabsContainer: (tabs) => <ul>{tabs}</ul>,
      tab: (step, index) => <li key={index}>tab:{step.title}</li>,
      stepsContainer: (steps) => <section>{steps}</section>,
      step: (step, index) => <div key={index}>body:{step.title}</div>,
      nav: (first, last) => <footer>{`first=${first} last=${last}`}</footer>,
    };
    render(
      <Wizard renderer={renderer} steps={makeSteps()} onFinish={() => {}} />,
    );

    expect(screen.getByText('tab:Step 2')).toBeTruthy();
    expect(screen.getByText('body:Step 3')).toBeTruthy();
    expect(screen.getByText('first=true last=false')).toBeTruthy();
  });
});
