import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2566 } from '../c25/c2566';
import { Component2567 } from '../c25/c2567';
import { Component2568 } from '../c25/c2568';

interface Item855<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode855 { Compact, Expanded, Hidden }

export interface Component855Props extends BaseProps {
  label?: string;
  initialMode?: Mode855;
  children?: ReactNode;
}

function computeItems855(seed: number, size: number): Item855[] {
  const items: Item855[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 660) % 997 });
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

export function Component855({ id, depth, className, onSelect, label = 'Component 855', initialMode = Mode855.Compact }: Component855Props) {
  const [mode, setMode] = useState<Mode855>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems855(660, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode855.Compact ? Mode855.Expanded : Mode855.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode855.Hidden) return null;

  return (
    <section className={classNames('component-855', className, mode === Mode855.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode855.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2566 id={id + '-2566'} depth={depth + 1} onSelect={onSelect} />
        <Component2567 id={id + '-2567'} depth={depth + 1} onSelect={onSelect} />
        <Component2568 id={id + '-2568'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
