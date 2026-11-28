import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2617 } from '../c26/c2617';
import { Component2618 } from '../c26/c2618';
import { Component2619 } from '../c26/c2619';

interface Item872<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode872 { Compact, Expanded, Hidden }

export interface Component872Props extends BaseProps {
  label?: string;
  initialMode?: Mode872;
  children?: ReactNode;
}

function computeItems872(seed: number, size: number): Item872[] {
  const items: Item872[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 238) % 997 });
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

export function Component872({ id, depth, className, onSelect, label = 'Component 872', initialMode = Mode872.Compact }: Component872Props) {
  const [mode, setMode] = useState<Mode872>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems872(238, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode872.Compact ? Mode872.Expanded : Mode872.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode872.Hidden) return null;

  return (
    <section className={classNames('component-872', className, mode === Mode872.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode872.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2617 id={id + '-2617'} depth={depth + 1} onSelect={onSelect} />
        <Component2618 id={id + '-2618'} depth={depth + 1} onSelect={onSelect} />
        <Component2619 id={id + '-2619'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
