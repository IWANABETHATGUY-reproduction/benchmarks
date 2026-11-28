import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3196 } from '../c31/c3196';
import { Component3197 } from '../c31/c3197';
import { Component3198 } from '../c31/c3198';

interface Item1065<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1065 { Compact, Expanded, Hidden }

export interface Component1065Props extends BaseProps {
  label?: string;
  initialMode?: Mode1065;
  children?: ReactNode;
}

function computeItems1065(seed: number, size: number): Item1065[] {
  const items: Item1065[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 203) % 997 });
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

export function Component1065({ id, depth, className, onSelect, label = 'Component 1065', initialMode = Mode1065.Compact }: Component1065Props) {
  const [mode, setMode] = useState<Mode1065>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1065(203, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1065.Compact ? Mode1065.Expanded : Mode1065.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1065.Hidden) return null;

  return (
    <section className={classNames('component-1065', className, mode === Mode1065.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1065.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3196 id={id + '-3196'} depth={depth + 1} onSelect={onSelect} />
        <Component3197 id={id + '-3197'} depth={depth + 1} onSelect={onSelect} />
        <Component3198 id={id + '-3198'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
