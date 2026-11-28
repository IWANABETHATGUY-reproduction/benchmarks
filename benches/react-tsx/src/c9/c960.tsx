import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2881 } from '../c28/c2881';
import { Component2882 } from '../c28/c2882';
import { Component2883 } from '../c28/c2883';

interface Item960<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode960 { Compact, Expanded, Hidden }

export interface Component960Props extends BaseProps {
  label?: string;
  initialMode?: Mode960;
  children?: ReactNode;
}

function computeItems960(seed: number, size: number): Item960[] {
  const items: Item960[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 597) % 997 });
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

export function Component960({ id, depth, className, onSelect, label = 'Component 960', initialMode = Mode960.Compact }: Component960Props) {
  const [mode, setMode] = useState<Mode960>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems960(597, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode960.Compact ? Mode960.Expanded : Mode960.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode960.Hidden) return null;

  return (
    <section className={classNames('component-960', className, mode === Mode960.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode960.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2881 id={id + '-2881'} depth={depth + 1} onSelect={onSelect} />
        <Component2882 id={id + '-2882'} depth={depth + 1} onSelect={onSelect} />
        <Component2883 id={id + '-2883'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
