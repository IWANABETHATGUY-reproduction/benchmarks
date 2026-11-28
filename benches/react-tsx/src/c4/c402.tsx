import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1207 } from '../c12/c1207';
import { Component1208 } from '../c12/c1208';
import { Component1209 } from '../c12/c1209';

interface Item402<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode402 { Compact, Expanded, Hidden }

export interface Component402Props extends BaseProps {
  label?: string;
  initialMode?: Mode402;
  children?: ReactNode;
}

function computeItems402(seed: number, size: number): Item402[] {
  const items: Item402[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 500) % 997 });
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

export function Component402({ id, depth, className, onSelect, label = 'Component 402', initialMode = Mode402.Compact }: Component402Props) {
  const [mode, setMode] = useState<Mode402>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems402(500, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode402.Compact ? Mode402.Expanded : Mode402.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode402.Hidden) return null;

  return (
    <section className={classNames('component-402', className, mode === Mode402.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode402.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1207 id={id + '-1207'} depth={depth + 1} onSelect={onSelect} />
        <Component1208 id={id + '-1208'} depth={depth + 1} onSelect={onSelect} />
        <Component1209 id={id + '-1209'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
