import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2989 } from '../c29/c2989';
import { Component2990 } from '../c29/c2990';
import { Component2991 } from '../c29/c2991';

interface Item996<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode996 { Compact, Expanded, Hidden }

export interface Component996Props extends BaseProps {
  label?: string;
  initialMode?: Mode996;
  children?: ReactNode;
}

function computeItems996(seed: number, size: number): Item996[] {
  const items: Item996[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 282) % 997 });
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

export function Component996({ id, depth, className, onSelect, label = 'Component 996', initialMode = Mode996.Compact }: Component996Props) {
  const [mode, setMode] = useState<Mode996>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems996(282, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode996.Compact ? Mode996.Expanded : Mode996.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode996.Hidden) return null;

  return (
    <section className={classNames('component-996', className, mode === Mode996.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode996.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2989 id={id + '-2989'} depth={depth + 1} onSelect={onSelect} />
        <Component2990 id={id + '-2990'} depth={depth + 1} onSelect={onSelect} />
        <Component2991 id={id + '-2991'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
