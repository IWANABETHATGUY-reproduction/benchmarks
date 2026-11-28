import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2548 } from '../c25/c2548';
import { Component2549 } from '../c25/c2549';
import { Component2550 } from '../c25/c2550';

interface Item849<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode849 { Compact, Expanded, Hidden }

export interface Component849Props extends BaseProps {
  label?: string;
  initialMode?: Mode849;
  children?: ReactNode;
}

function computeItems849(seed: number, size: number): Item849[] {
  const items: Item849[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 760) % 997 });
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

export function Component849({ id, depth, className, onSelect, label = 'Component 849', initialMode = Mode849.Compact }: Component849Props) {
  const [mode, setMode] = useState<Mode849>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems849(760, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode849.Compact ? Mode849.Expanded : Mode849.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode849.Hidden) return null;

  return (
    <section className={classNames('component-849', className, mode === Mode849.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode849.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2548 id={id + '-2548'} depth={depth + 1} onSelect={onSelect} />
        <Component2549 id={id + '-2549'} depth={depth + 1} onSelect={onSelect} />
        <Component2550 id={id + '-2550'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
