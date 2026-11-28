import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2257 } from '../c22/c2257';
import { Component2258 } from '../c22/c2258';
import { Component2259 } from '../c22/c2259';

interface Item752<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode752 { Compact, Expanded, Hidden }

export interface Component752Props extends BaseProps {
  label?: string;
  initialMode?: Mode752;
  children?: ReactNode;
}

function computeItems752(seed: number, size: number): Item752[] {
  const items: Item752[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 93) % 997 });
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

export function Component752({ id, depth, className, onSelect, label = 'Component 752', initialMode = Mode752.Compact }: Component752Props) {
  const [mode, setMode] = useState<Mode752>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems752(93, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode752.Compact ? Mode752.Expanded : Mode752.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode752.Hidden) return null;

  return (
    <section className={classNames('component-752', className, mode === Mode752.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode752.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2257 id={id + '-2257'} depth={depth + 1} onSelect={onSelect} />
        <Component2258 id={id + '-2258'} depth={depth + 1} onSelect={onSelect} />
        <Component2259 id={id + '-2259'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
