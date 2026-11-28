import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2938 } from '../c29/c2938';
import { Component2939 } from '../c29/c2939';
import { Component2940 } from '../c29/c2940';

interface Item979<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode979 { Compact, Expanded, Hidden }

export interface Component979Props extends BaseProps {
  label?: string;
  initialMode?: Mode979;
  children?: ReactNode;
}

function computeItems979(seed: number, size: number): Item979[] {
  const items: Item979[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 64) % 997 });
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

export function Component979({ id, depth, className, onSelect, label = 'Component 979', initialMode = Mode979.Compact }: Component979Props) {
  const [mode, setMode] = useState<Mode979>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems979(64, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode979.Compact ? Mode979.Expanded : Mode979.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode979.Hidden) return null;

  return (
    <section className={classNames('component-979', className, mode === Mode979.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode979.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2938 id={id + '-2938'} depth={depth + 1} onSelect={onSelect} />
        <Component2939 id={id + '-2939'} depth={depth + 1} onSelect={onSelect} />
        <Component2940 id={id + '-2940'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
