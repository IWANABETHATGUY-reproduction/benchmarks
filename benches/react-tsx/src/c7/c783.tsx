import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2350 } from '../c23/c2350';
import { Component2351 } from '../c23/c2351';
import { Component2352 } from '../c23/c2352';

interface Item783<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode783 { Compact, Expanded, Hidden }

export interface Component783Props extends BaseProps {
  label?: string;
  initialMode?: Mode783;
  children?: ReactNode;
}

function computeItems783(seed: number, size: number): Item783[] {
  const items: Item783[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 305) % 997 });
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

export function Component783({ id, depth, className, onSelect, label = 'Component 783', initialMode = Mode783.Compact }: Component783Props) {
  const [mode, setMode] = useState<Mode783>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems783(305, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode783.Compact ? Mode783.Expanded : Mode783.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode783.Hidden) return null;

  return (
    <section className={classNames('component-783', className, mode === Mode783.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode783.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2350 id={id + '-2350'} depth={depth + 1} onSelect={onSelect} />
        <Component2351 id={id + '-2351'} depth={depth + 1} onSelect={onSelect} />
        <Component2352 id={id + '-2352'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
