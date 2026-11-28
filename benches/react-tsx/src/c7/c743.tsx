import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2230 } from '../c22/c2230';
import { Component2231 } from '../c22/c2231';
import { Component2232 } from '../c22/c2232';

interface Item743<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode743 { Compact, Expanded, Hidden }

export interface Component743Props extends BaseProps {
  label?: string;
  initialMode?: Mode743;
  children?: ReactNode;
}

function computeItems743(seed: number, size: number): Item743[] {
  const items: Item743[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 385) % 997 });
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

export function Component743({ id, depth, className, onSelect, label = 'Component 743', initialMode = Mode743.Compact }: Component743Props) {
  const [mode, setMode] = useState<Mode743>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems743(385, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode743.Compact ? Mode743.Expanded : Mode743.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode743.Hidden) return null;

  return (
    <section className={classNames('component-743', className, mode === Mode743.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode743.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2230 id={id + '-2230'} depth={depth + 1} onSelect={onSelect} />
        <Component2231 id={id + '-2231'} depth={depth + 1} onSelect={onSelect} />
        <Component2232 id={id + '-2232'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
