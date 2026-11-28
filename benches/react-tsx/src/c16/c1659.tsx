import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4978 } from '../c49/c4978';
import { Component4979 } from '../c49/c4979';
import { Component4980 } from '../c49/c4980';

interface Item1659<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1659 { Compact, Expanded, Hidden }

export interface Component1659Props extends BaseProps {
  label?: string;
  initialMode?: Mode1659;
  children?: ReactNode;
}

function computeItems1659(seed: number, size: number): Item1659[] {
  const items: Item1659[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 30) % 997 });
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

export function Component1659({ id, depth, className, onSelect, label = 'Component 1659', initialMode = Mode1659.Compact }: Component1659Props) {
  const [mode, setMode] = useState<Mode1659>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1659(30, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1659.Compact ? Mode1659.Expanded : Mode1659.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1659.Hidden) return null;

  return (
    <section className={classNames('component-1659', className, mode === Mode1659.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1659.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4978 id={id + '-4978'} depth={depth + 1} onSelect={onSelect} />
        <Component4979 id={id + '-4979'} depth={depth + 1} onSelect={onSelect} />
        <Component4980 id={id + '-4980'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
