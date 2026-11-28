import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2782 } from '../c27/c2782';
import { Component2783 } from '../c27/c2783';
import { Component2784 } from '../c27/c2784';

interface Item927<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode927 { Compact, Expanded, Hidden }

export interface Component927Props extends BaseProps {
  label?: string;
  initialMode?: Mode927;
  children?: ReactNode;
}

function computeItems927(seed: number, size: number): Item927[] {
  const items: Item927[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 564) % 997 });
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

export function Component927({ id, depth, className, onSelect, label = 'Component 927', initialMode = Mode927.Compact }: Component927Props) {
  const [mode, setMode] = useState<Mode927>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems927(564, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode927.Compact ? Mode927.Expanded : Mode927.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode927.Hidden) return null;

  return (
    <section className={classNames('component-927', className, mode === Mode927.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode927.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2782 id={id + '-2782'} depth={depth + 1} onSelect={onSelect} />
        <Component2783 id={id + '-2783'} depth={depth + 1} onSelect={onSelect} />
        <Component2784 id={id + '-2784'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
