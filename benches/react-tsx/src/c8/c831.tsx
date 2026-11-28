import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2494 } from '../c24/c2494';
import { Component2495 } from '../c24/c2495';
import { Component2496 } from '../c24/c2496';

interface Item831<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode831 { Compact, Expanded, Hidden }

export interface Component831Props extends BaseProps {
  label?: string;
  initialMode?: Mode831;
  children?: ReactNode;
}

function computeItems831(seed: number, size: number): Item831[] {
  const items: Item831[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 877) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component831({ id, depth, className, onSelect, label = 'Component 831', initialMode = Mode831.Compact }: Component831Props) {
  const [mode, setMode] = useState<Mode831>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems831(877, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode831.Compact ? Mode831.Expanded : Mode831.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode831.Hidden) return null;

  return (
    <section className={classNames('component-831', className, mode === Mode831.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode831.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2494 id={id + '-2494'} depth={depth + 1} onSelect={onSelect} />
        <Component2495 id={id + '-2495'} depth={depth + 1} onSelect={onSelect} />
        <Component2496 id={id + '-2496'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
