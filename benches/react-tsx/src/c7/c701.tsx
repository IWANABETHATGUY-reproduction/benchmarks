import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2104 } from '../c21/c2104';
import { Component2105 } from '../c21/c2105';
import { Component2106 } from '../c21/c2106';

interface Item701<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode701 { Compact, Expanded, Hidden }

export interface Component701Props extends BaseProps {
  label?: string;
  initialMode?: Mode701;
  children?: ReactNode;
}

function computeItems701(seed: number, size: number): Item701[] {
  const items: Item701[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 275) % 997 });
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

export function Component701({ id, depth, className, onSelect, label = 'Component 701', initialMode = Mode701.Compact }: Component701Props) {
  const [mode, setMode] = useState<Mode701>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems701(275, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode701.Compact ? Mode701.Expanded : Mode701.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode701.Hidden) return null;

  return (
    <section className={classNames('component-701', className, mode === Mode701.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode701.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2104 id={id + '-2104'} depth={depth + 1} onSelect={onSelect} />
        <Component2105 id={id + '-2105'} depth={depth + 1} onSelect={onSelect} />
        <Component2106 id={id + '-2106'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
