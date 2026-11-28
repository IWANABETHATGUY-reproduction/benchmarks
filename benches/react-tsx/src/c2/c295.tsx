import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component886 } from '../c8/c886';
import { Component887 } from '../c8/c887';
import { Component888 } from '../c8/c888';

interface Item295<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode295 { Compact, Expanded, Hidden }

export interface Component295Props extends BaseProps {
  label?: string;
  initialMode?: Mode295;
  children?: ReactNode;
}

function computeItems295(seed: number, size: number): Item295[] {
  const items: Item295[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 614) % 997 });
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

export function Component295({ id, depth, className, onSelect, label = 'Component 295', initialMode = Mode295.Compact }: Component295Props) {
  const [mode, setMode] = useState<Mode295>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems295(614, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode295.Compact ? Mode295.Expanded : Mode295.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode295.Hidden) return null;

  return (
    <section className={classNames('component-295', className, mode === Mode295.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode295.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component886 id={id + '-886'} depth={depth + 1} onSelect={onSelect} />
        <Component887 id={id + '-887'} depth={depth + 1} onSelect={onSelect} />
        <Component888 id={id + '-888'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
