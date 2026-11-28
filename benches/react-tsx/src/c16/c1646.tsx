import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4939 } from '../c49/c4939';
import { Component4940 } from '../c49/c4940';
import { Component4941 } from '../c49/c4941';

interface Item1646<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1646 { Compact, Expanded, Hidden }

export interface Component1646Props extends BaseProps {
  label?: string;
  initialMode?: Mode1646;
  children?: ReactNode;
}

function computeItems1646(seed: number, size: number): Item1646[] {
  const items: Item1646[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 546) % 997 });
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

export function Component1646({ id, depth, className, onSelect, label = 'Component 1646', initialMode = Mode1646.Compact }: Component1646Props) {
  const [mode, setMode] = useState<Mode1646>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1646(546, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1646.Compact ? Mode1646.Expanded : Mode1646.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1646.Hidden) return null;

  return (
    <section className={classNames('component-1646', className, mode === Mode1646.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1646.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4939 id={id + '-4939'} depth={depth + 1} onSelect={onSelect} />
        <Component4940 id={id + '-4940'} depth={depth + 1} onSelect={onSelect} />
        <Component4941 id={id + '-4941'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
