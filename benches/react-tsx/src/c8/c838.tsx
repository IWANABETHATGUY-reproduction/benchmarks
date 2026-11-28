import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2515 } from '../c25/c2515';
import { Component2516 } from '../c25/c2516';
import { Component2517 } from '../c25/c2517';

interface Item838<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode838 { Compact, Expanded, Hidden }

export interface Component838Props extends BaseProps {
  label?: string;
  initialMode?: Mode838;
  children?: ReactNode;
}

function computeItems838(seed: number, size: number): Item838[] {
  const items: Item838[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 858) % 997 });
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

export function Component838({ id, depth, className, onSelect, label = 'Component 838', initialMode = Mode838.Compact }: Component838Props) {
  const [mode, setMode] = useState<Mode838>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems838(858, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode838.Compact ? Mode838.Expanded : Mode838.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode838.Hidden) return null;

  return (
    <section className={classNames('component-838', className, mode === Mode838.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode838.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2515 id={id + '-2515'} depth={depth + 1} onSelect={onSelect} />
        <Component2516 id={id + '-2516'} depth={depth + 1} onSelect={onSelect} />
        <Component2517 id={id + '-2517'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
