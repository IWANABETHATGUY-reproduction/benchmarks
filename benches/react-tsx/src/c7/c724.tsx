import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2173 } from '../c21/c2173';
import { Component2174 } from '../c21/c2174';
import { Component2175 } from '../c21/c2175';

interface Item724<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode724 { Compact, Expanded, Hidden }

export interface Component724Props extends BaseProps {
  label?: string;
  initialMode?: Mode724;
  children?: ReactNode;
}

function computeItems724(seed: number, size: number): Item724[] {
  const items: Item724[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 257) % 997 });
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

export function Component724({ id, depth, className, onSelect, label = 'Component 724', initialMode = Mode724.Compact }: Component724Props) {
  const [mode, setMode] = useState<Mode724>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems724(257, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode724.Compact ? Mode724.Expanded : Mode724.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode724.Hidden) return null;

  return (
    <section className={classNames('component-724', className, mode === Mode724.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode724.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2173 id={id + '-2173'} depth={depth + 1} onSelect={onSelect} />
        <Component2174 id={id + '-2174'} depth={depth + 1} onSelect={onSelect} />
        <Component2175 id={id + '-2175'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
