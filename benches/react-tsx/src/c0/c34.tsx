import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component103 } from '../c1/c103';
import { Component104 } from '../c1/c104';
import { Component105 } from '../c1/c105';

interface Item34<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode34 { Compact, Expanded, Hidden }

export interface Component34Props extends BaseProps {
  label?: string;
  initialMode?: Mode34;
  children?: ReactNode;
}

function computeItems34(seed: number, size: number): Item34[] {
  const items: Item34[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 770) % 997 });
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

export function Component34({ id, depth, className, onSelect, label = 'Component 34', initialMode = Mode34.Compact }: Component34Props) {
  const [mode, setMode] = useState<Mode34>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems34(770, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode34.Compact ? Mode34.Expanded : Mode34.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode34.Hidden) return null;

  return (
    <section className={classNames('component-34', className, mode === Mode34.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode34.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component103 id={id + '-103'} depth={depth + 1} onSelect={onSelect} />
        <Component104 id={id + '-104'} depth={depth + 1} onSelect={onSelect} />
        <Component105 id={id + '-105'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
