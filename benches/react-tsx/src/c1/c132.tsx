import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component397 } from '../c3/c397';
import { Component398 } from '../c3/c398';
import { Component399 } from '../c3/c399';

interface Item132<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode132 { Compact, Expanded, Hidden }

export interface Component132Props extends BaseProps {
  label?: string;
  initialMode?: Mode132;
  children?: ReactNode;
}

function computeItems132(seed: number, size: number): Item132[] {
  const items: Item132[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 632) % 997 });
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

export function Component132({ id, depth, className, onSelect, label = 'Component 132', initialMode = Mode132.Compact }: Component132Props) {
  const [mode, setMode] = useState<Mode132>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems132(632, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode132.Compact ? Mode132.Expanded : Mode132.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode132.Hidden) return null;

  return (
    <section className={classNames('component-132', className, mode === Mode132.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode132.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component397 id={id + '-397'} depth={depth + 1} onSelect={onSelect} />
        <Component398 id={id + '-398'} depth={depth + 1} onSelect={onSelect} />
        <Component399 id={id + '-399'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
