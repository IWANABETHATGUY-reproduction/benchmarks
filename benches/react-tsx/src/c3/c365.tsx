import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1096 } from '../c10/c1096';
import { Component1097 } from '../c10/c1097';
import { Component1098 } from '../c10/c1098';

interface Item365<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode365 { Compact, Expanded, Hidden }

export interface Component365Props extends BaseProps {
  label?: string;
  initialMode?: Mode365;
  children?: ReactNode;
}

function computeItems365(seed: number, size: number): Item365[] {
  const items: Item365[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 515) % 997 });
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

export function Component365({ id, depth, className, onSelect, label = 'Component 365', initialMode = Mode365.Compact }: Component365Props) {
  const [mode, setMode] = useState<Mode365>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems365(515, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode365.Compact ? Mode365.Expanded : Mode365.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode365.Hidden) return null;

  return (
    <section className={classNames('component-365', className, mode === Mode365.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode365.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1096 id={id + '-1096'} depth={depth + 1} onSelect={onSelect} />
        <Component1097 id={id + '-1097'} depth={depth + 1} onSelect={onSelect} />
        <Component1098 id={id + '-1098'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
