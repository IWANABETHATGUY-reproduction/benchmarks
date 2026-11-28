import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component451 } from '../c4/c451';
import { Component452 } from '../c4/c452';
import { Component453 } from '../c4/c453';

interface Item150<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode150 { Compact, Expanded, Hidden }

export interface Component150Props extends BaseProps {
  label?: string;
  initialMode?: Mode150;
  children?: ReactNode;
}

function computeItems150(seed: number, size: number): Item150[] {
  const items: Item150[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 307) % 997 });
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

export function Component150({ id, depth, className, onSelect, label = 'Component 150', initialMode = Mode150.Compact }: Component150Props) {
  const [mode, setMode] = useState<Mode150>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems150(307, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode150.Compact ? Mode150.Expanded : Mode150.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode150.Hidden) return null;

  return (
    <section className={classNames('component-150', className, mode === Mode150.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode150.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component451 id={id + '-451'} depth={depth + 1} onSelect={onSelect} />
        <Component452 id={id + '-452'} depth={depth + 1} onSelect={onSelect} />
        <Component453 id={id + '-453'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
