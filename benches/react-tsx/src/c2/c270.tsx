import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component811 } from '../c8/c811';
import { Component812 } from '../c8/c812';
import { Component813 } from '../c8/c813';

interface Item270<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode270 { Compact, Expanded, Hidden }

export interface Component270Props extends BaseProps {
  label?: string;
  initialMode?: Mode270;
  children?: ReactNode;
}

function computeItems270(seed: number, size: number): Item270[] {
  const items: Item270[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 646) % 997 });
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

export function Component270({ id, depth, className, onSelect, label = 'Component 270', initialMode = Mode270.Compact }: Component270Props) {
  const [mode, setMode] = useState<Mode270>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems270(646, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode270.Compact ? Mode270.Expanded : Mode270.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode270.Hidden) return null;

  return (
    <section className={classNames('component-270', className, mode === Mode270.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode270.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component811 id={id + '-811'} depth={depth + 1} onSelect={onSelect} />
        <Component812 id={id + '-812'} depth={depth + 1} onSelect={onSelect} />
        <Component813 id={id + '-813'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
