import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2521 } from '../c25/c2521';
import { Component2522 } from '../c25/c2522';
import { Component2523 } from '../c25/c2523';

interface Item840<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode840 { Compact, Expanded, Hidden }

export interface Component840Props extends BaseProps {
  label?: string;
  initialMode?: Mode840;
  children?: ReactNode;
}

function computeItems840(seed: number, size: number): Item840[] {
  const items: Item840[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 441) % 997 });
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

export function Component840({ id, depth, className, onSelect, label = 'Component 840', initialMode = Mode840.Compact }: Component840Props) {
  const [mode, setMode] = useState<Mode840>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems840(441, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode840.Compact ? Mode840.Expanded : Mode840.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode840.Hidden) return null;

  return (
    <section className={classNames('component-840', className, mode === Mode840.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode840.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2521 id={id + '-2521'} depth={depth + 1} onSelect={onSelect} />
        <Component2522 id={id + '-2522'} depth={depth + 1} onSelect={onSelect} />
        <Component2523 id={id + '-2523'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
