import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4576 } from '../c45/c4576';
import { Component4577 } from '../c45/c4577';
import { Component4578 } from '../c45/c4578';

interface Item1525<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1525 { Compact, Expanded, Hidden }

export interface Component1525Props extends BaseProps {
  label?: string;
  initialMode?: Mode1525;
  children?: ReactNode;
}

function computeItems1525(seed: number, size: number): Item1525[] {
  const items: Item1525[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 283) % 997 });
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

export function Component1525({ id, depth, className, onSelect, label = 'Component 1525', initialMode = Mode1525.Compact }: Component1525Props) {
  const [mode, setMode] = useState<Mode1525>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1525(283, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1525.Compact ? Mode1525.Expanded : Mode1525.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1525.Hidden) return null;

  return (
    <section className={classNames('component-1525', className, mode === Mode1525.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1525.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4576 id={id + '-4576'} depth={depth + 1} onSelect={onSelect} />
        <Component4577 id={id + '-4577'} depth={depth + 1} onSelect={onSelect} />
        <Component4578 id={id + '-4578'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
