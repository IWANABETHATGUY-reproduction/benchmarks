import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2851 } from '../c28/c2851';
import { Component2852 } from '../c28/c2852';
import { Component2853 } from '../c28/c2853';

interface Item950<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode950 { Compact, Expanded, Hidden }

export interface Component950Props extends BaseProps {
  label?: string;
  initialMode?: Mode950;
  children?: ReactNode;
}

function computeItems950(seed: number, size: number): Item950[] {
  const items: Item950[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 826) % 997 });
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

export function Component950({ id, depth, className, onSelect, label = 'Component 950', initialMode = Mode950.Compact }: Component950Props) {
  const [mode, setMode] = useState<Mode950>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems950(826, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode950.Compact ? Mode950.Expanded : Mode950.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode950.Hidden) return null;

  return (
    <section className={classNames('component-950', className, mode === Mode950.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode950.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2851 id={id + '-2851'} depth={depth + 1} onSelect={onSelect} />
        <Component2852 id={id + '-2852'} depth={depth + 1} onSelect={onSelect} />
        <Component2853 id={id + '-2853'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
