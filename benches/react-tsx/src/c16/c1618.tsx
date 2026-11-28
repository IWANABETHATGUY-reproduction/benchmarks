import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4855 } from '../c48/c4855';
import { Component4856 } from '../c48/c4856';
import { Component4857 } from '../c48/c4857';

interface Item1618<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1618 { Compact, Expanded, Hidden }

export interface Component1618Props extends BaseProps {
  label?: string;
  initialMode?: Mode1618;
  children?: ReactNode;
}

function computeItems1618(seed: number, size: number): Item1618[] {
  const items: Item1618[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 613) % 997 });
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

export function Component1618({ id, depth, className, onSelect, label = 'Component 1618', initialMode = Mode1618.Compact }: Component1618Props) {
  const [mode, setMode] = useState<Mode1618>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1618(613, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1618.Compact ? Mode1618.Expanded : Mode1618.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1618.Hidden) return null;

  return (
    <section className={classNames('component-1618', className, mode === Mode1618.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1618.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4855 id={id + '-4855'} depth={depth + 1} onSelect={onSelect} />
        <Component4856 id={id + '-4856'} depth={depth + 1} onSelect={onSelect} />
        <Component4857 id={id + '-4857'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
