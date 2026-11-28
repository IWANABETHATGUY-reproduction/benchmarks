import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2980 } from '../c29/c2980';
import { Component2981 } from '../c29/c2981';
import { Component2982 } from '../c29/c2982';

interface Item993<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode993 { Compact, Expanded, Hidden }

export interface Component993Props extends BaseProps {
  label?: string;
  initialMode?: Mode993;
  children?: ReactNode;
}

function computeItems993(seed: number, size: number): Item993[] {
  const items: Item993[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 656) % 997 });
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

export function Component993({ id, depth, className, onSelect, label = 'Component 993', initialMode = Mode993.Compact }: Component993Props) {
  const [mode, setMode] = useState<Mode993>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems993(656, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode993.Compact ? Mode993.Expanded : Mode993.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode993.Hidden) return null;

  return (
    <section className={classNames('component-993', className, mode === Mode993.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode993.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2980 id={id + '-2980'} depth={depth + 1} onSelect={onSelect} />
        <Component2981 id={id + '-2981'} depth={depth + 1} onSelect={onSelect} />
        <Component2982 id={id + '-2982'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
