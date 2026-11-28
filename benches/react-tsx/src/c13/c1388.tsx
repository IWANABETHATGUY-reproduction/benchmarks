import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4165 } from '../c41/c4165';
import { Component4166 } from '../c41/c4166';
import { Component4167 } from '../c41/c4167';

interface Item1388<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1388 { Compact, Expanded, Hidden }

export interface Component1388Props extends BaseProps {
  label?: string;
  initialMode?: Mode1388;
  children?: ReactNode;
}

function computeItems1388(seed: number, size: number): Item1388[] {
  const items: Item1388[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 161) % 997 });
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

export function Component1388({ id, depth, className, onSelect, label = 'Component 1388', initialMode = Mode1388.Compact }: Component1388Props) {
  const [mode, setMode] = useState<Mode1388>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1388(161, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1388.Compact ? Mode1388.Expanded : Mode1388.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1388.Hidden) return null;

  return (
    <section className={classNames('component-1388', className, mode === Mode1388.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1388.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4165 id={id + '-4165'} depth={depth + 1} onSelect={onSelect} />
        <Component4166 id={id + '-4166'} depth={depth + 1} onSelect={onSelect} />
        <Component4167 id={id + '-4167'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
