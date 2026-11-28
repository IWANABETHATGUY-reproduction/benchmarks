import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3484 } from '../c34/c3484';
import { Component3485 } from '../c34/c3485';
import { Component3486 } from '../c34/c3486';

interface Item1161<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1161 { Compact, Expanded, Hidden }

export interface Component1161Props extends BaseProps {
  label?: string;
  initialMode?: Mode1161;
  children?: ReactNode;
}

function computeItems1161(seed: number, size: number): Item1161[] {
  const items: Item1161[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 152) % 997 });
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

export function Component1161({ id, depth, className, onSelect, label = 'Component 1161', initialMode = Mode1161.Compact }: Component1161Props) {
  const [mode, setMode] = useState<Mode1161>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1161(152, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1161.Compact ? Mode1161.Expanded : Mode1161.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1161.Hidden) return null;

  return (
    <section className={classNames('component-1161', className, mode === Mode1161.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1161.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3484 id={id + '-3484'} depth={depth + 1} onSelect={onSelect} />
        <Component3485 id={id + '-3485'} depth={depth + 1} onSelect={onSelect} />
        <Component3486 id={id + '-3486'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
