import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4900 } from '../c49/c4900';
import { Component4901 } from '../c49/c4901';
import { Component4902 } from '../c49/c4902';

interface Item1633<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1633 { Compact, Expanded, Hidden }

export interface Component1633Props extends BaseProps {
  label?: string;
  initialMode?: Mode1633;
  children?: ReactNode;
}

function computeItems1633(seed: number, size: number): Item1633[] {
  const items: Item1633[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 943) % 997 });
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

export function Component1633({ id, depth, className, onSelect, label = 'Component 1633', initialMode = Mode1633.Compact }: Component1633Props) {
  const [mode, setMode] = useState<Mode1633>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1633(943, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1633.Compact ? Mode1633.Expanded : Mode1633.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1633.Hidden) return null;

  return (
    <section className={classNames('component-1633', className, mode === Mode1633.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1633.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4900 id={id + '-4900'} depth={depth + 1} onSelect={onSelect} />
        <Component4901 id={id + '-4901'} depth={depth + 1} onSelect={onSelect} />
        <Component4902 id={id + '-4902'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
