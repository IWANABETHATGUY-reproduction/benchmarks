import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component877 } from '../c8/c877';
import { Component878 } from '../c8/c878';
import { Component879 } from '../c8/c879';

interface Item292<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode292 { Compact, Expanded, Hidden }

export interface Component292Props extends BaseProps {
  label?: string;
  initialMode?: Mode292;
  children?: ReactNode;
}

function computeItems292(seed: number, size: number): Item292[] {
  const items: Item292[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 588) % 997 });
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

export function Component292({ id, depth, className, onSelect, label = 'Component 292', initialMode = Mode292.Compact }: Component292Props) {
  const [mode, setMode] = useState<Mode292>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems292(588, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode292.Compact ? Mode292.Expanded : Mode292.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode292.Hidden) return null;

  return (
    <section className={classNames('component-292', className, mode === Mode292.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode292.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component877 id={id + '-877'} depth={depth + 1} onSelect={onSelect} />
        <Component878 id={id + '-878'} depth={depth + 1} onSelect={onSelect} />
        <Component879 id={id + '-879'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
