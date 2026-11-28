import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4753 } from '../c47/c4753';
import { Component4754 } from '../c47/c4754';
import { Component4755 } from '../c47/c4755';

interface Item1584<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1584 { Compact, Expanded, Hidden }

export interface Component1584Props extends BaseProps {
  label?: string;
  initialMode?: Mode1584;
  children?: ReactNode;
}

function computeItems1584(seed: number, size: number): Item1584[] {
  const items: Item1584[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 810) % 997 });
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

export function Component1584({ id, depth, className, onSelect, label = 'Component 1584', initialMode = Mode1584.Compact }: Component1584Props) {
  const [mode, setMode] = useState<Mode1584>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1584(810, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1584.Compact ? Mode1584.Expanded : Mode1584.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1584.Hidden) return null;

  return (
    <section className={classNames('component-1584', className, mode === Mode1584.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1584.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4753 id={id + '-4753'} depth={depth + 1} onSelect={onSelect} />
        <Component4754 id={id + '-4754'} depth={depth + 1} onSelect={onSelect} />
        <Component4755 id={id + '-4755'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
