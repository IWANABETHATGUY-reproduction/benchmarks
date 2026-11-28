import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4108 } from '../c41/c4108';
import { Component4109 } from '../c41/c4109';
import { Component4110 } from '../c41/c4110';

interface Item1369<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1369 { Compact, Expanded, Hidden }

export interface Component1369Props extends BaseProps {
  label?: string;
  initialMode?: Mode1369;
  children?: ReactNode;
}

function computeItems1369(seed: number, size: number): Item1369[] {
  const items: Item1369[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 939) % 997 });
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

export function Component1369({ id, depth, className, onSelect, label = 'Component 1369', initialMode = Mode1369.Compact }: Component1369Props) {
  const [mode, setMode] = useState<Mode1369>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1369(939, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1369.Compact ? Mode1369.Expanded : Mode1369.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1369.Hidden) return null;

  return (
    <section className={classNames('component-1369', className, mode === Mode1369.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1369.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4108 id={id + '-4108'} depth={depth + 1} onSelect={onSelect} />
        <Component4109 id={id + '-4109'} depth={depth + 1} onSelect={onSelect} />
        <Component4110 id={id + '-4110'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
