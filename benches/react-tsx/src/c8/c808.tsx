import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2425 } from '../c24/c2425';
import { Component2426 } from '../c24/c2426';
import { Component2427 } from '../c24/c2427';

interface Item808<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode808 { Compact, Expanded, Hidden }

export interface Component808Props extends BaseProps {
  label?: string;
  initialMode?: Mode808;
  children?: ReactNode;
}

function computeItems808(seed: number, size: number): Item808[] {
  const items: Item808[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 444) % 997 });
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

export function Component808({ id, depth, className, onSelect, label = 'Component 808', initialMode = Mode808.Compact }: Component808Props) {
  const [mode, setMode] = useState<Mode808>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems808(444, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode808.Compact ? Mode808.Expanded : Mode808.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode808.Hidden) return null;

  return (
    <section className={classNames('component-808', className, mode === Mode808.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode808.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2425 id={id + '-2425'} depth={depth + 1} onSelect={onSelect} />
        <Component2426 id={id + '-2426'} depth={depth + 1} onSelect={onSelect} />
        <Component2427 id={id + '-2427'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
