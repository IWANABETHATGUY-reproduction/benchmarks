import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4603 } from '../c46/c4603';
import { Component4604 } from '../c46/c4604';
import { Component4605 } from '../c46/c4605';

interface Item1534<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1534 { Compact, Expanded, Hidden }

export interface Component1534Props extends BaseProps {
  label?: string;
  initialMode?: Mode1534;
  children?: ReactNode;
}

function computeItems1534(seed: number, size: number): Item1534[] {
  const items: Item1534[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 931) % 997 });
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

export function Component1534({ id, depth, className, onSelect, label = 'Component 1534', initialMode = Mode1534.Compact }: Component1534Props) {
  const [mode, setMode] = useState<Mode1534>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1534(931, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1534.Compact ? Mode1534.Expanded : Mode1534.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1534.Hidden) return null;

  return (
    <section className={classNames('component-1534', className, mode === Mode1534.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1534.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4603 id={id + '-4603'} depth={depth + 1} onSelect={onSelect} />
        <Component4604 id={id + '-4604'} depth={depth + 1} onSelect={onSelect} />
        <Component4605 id={id + '-4605'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
