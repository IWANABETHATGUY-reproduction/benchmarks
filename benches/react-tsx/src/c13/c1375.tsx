import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4126 } from '../c41/c4126';
import { Component4127 } from '../c41/c4127';
import { Component4128 } from '../c41/c4128';

interface Item1375<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1375 { Compact, Expanded, Hidden }

export interface Component1375Props extends BaseProps {
  label?: string;
  initialMode?: Mode1375;
  children?: ReactNode;
}

function computeItems1375(seed: number, size: number): Item1375[] {
  const items: Item1375[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 285) % 997 });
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

export function Component1375({ id, depth, className, onSelect, label = 'Component 1375', initialMode = Mode1375.Compact }: Component1375Props) {
  const [mode, setMode] = useState<Mode1375>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1375(285, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1375.Compact ? Mode1375.Expanded : Mode1375.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1375.Hidden) return null;

  return (
    <section className={classNames('component-1375', className, mode === Mode1375.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1375.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4126 id={id + '-4126'} depth={depth + 1} onSelect={onSelect} />
        <Component4127 id={id + '-4127'} depth={depth + 1} onSelect={onSelect} />
        <Component4128 id={id + '-4128'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
