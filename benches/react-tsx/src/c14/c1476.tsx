import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4429 } from '../c44/c4429';
import { Component4430 } from '../c44/c4430';
import { Component4431 } from '../c44/c4431';

interface Item1476<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1476 { Compact, Expanded, Hidden }

export interface Component1476Props extends BaseProps {
  label?: string;
  initialMode?: Mode1476;
  children?: ReactNode;
}

function computeItems1476(seed: number, size: number): Item1476[] {
  const items: Item1476[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 364) % 997 });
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

export function Component1476({ id, depth, className, onSelect, label = 'Component 1476', initialMode = Mode1476.Compact }: Component1476Props) {
  const [mode, setMode] = useState<Mode1476>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1476(364, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1476.Compact ? Mode1476.Expanded : Mode1476.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1476.Hidden) return null;

  return (
    <section className={classNames('component-1476', className, mode === Mode1476.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1476.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4429 id={id + '-4429'} depth={depth + 1} onSelect={onSelect} />
        <Component4430 id={id + '-4430'} depth={depth + 1} onSelect={onSelect} />
        <Component4431 id={id + '-4431'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
