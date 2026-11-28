import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component715 } from '../c7/c715';
import { Component716 } from '../c7/c716';
import { Component717 } from '../c7/c717';

interface Item238<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode238 { Compact, Expanded, Hidden }

export interface Component238Props extends BaseProps {
  label?: string;
  initialMode?: Mode238;
  children?: ReactNode;
}

function computeItems238(seed: number, size: number): Item238[] {
  const items: Item238[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 83) % 997 });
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

export function Component238({ id, depth, className, onSelect, label = 'Component 238', initialMode = Mode238.Compact }: Component238Props) {
  const [mode, setMode] = useState<Mode238>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems238(83, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode238.Compact ? Mode238.Expanded : Mode238.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode238.Hidden) return null;

  return (
    <section className={classNames('component-238', className, mode === Mode238.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode238.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component715 id={id + '-715'} depth={depth + 1} onSelect={onSelect} />
        <Component716 id={id + '-716'} depth={depth + 1} onSelect={onSelect} />
        <Component717 id={id + '-717'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
