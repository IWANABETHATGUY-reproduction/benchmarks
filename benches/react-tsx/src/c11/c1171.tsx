import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3514 } from '../c35/c3514';
import { Component3515 } from '../c35/c3515';
import { Component3516 } from '../c35/c3516';

interface Item1171<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1171 { Compact, Expanded, Hidden }

export interface Component1171Props extends BaseProps {
  label?: string;
  initialMode?: Mode1171;
  children?: ReactNode;
}

function computeItems1171(seed: number, size: number): Item1171[] {
  const items: Item1171[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 479) % 997 });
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

export function Component1171({ id, depth, className, onSelect, label = 'Component 1171', initialMode = Mode1171.Compact }: Component1171Props) {
  const [mode, setMode] = useState<Mode1171>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1171(479, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1171.Compact ? Mode1171.Expanded : Mode1171.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1171.Hidden) return null;

  return (
    <section className={classNames('component-1171', className, mode === Mode1171.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1171.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3514 id={id + '-3514'} depth={depth + 1} onSelect={onSelect} />
        <Component3515 id={id + '-3515'} depth={depth + 1} onSelect={onSelect} />
        <Component3516 id={id + '-3516'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
