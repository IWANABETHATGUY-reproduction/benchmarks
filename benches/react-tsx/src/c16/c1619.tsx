import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4858 } from '../c48/c4858';
import { Component4859 } from '../c48/c4859';
import { Component4860 } from '../c48/c4860';

interface Item1619<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1619 { Compact, Expanded, Hidden }

export interface Component1619Props extends BaseProps {
  label?: string;
  initialMode?: Mode1619;
  children?: ReactNode;
}

function computeItems1619(seed: number, size: number): Item1619[] {
  const items: Item1619[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 18) % 997 });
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

export function Component1619({ id, depth, className, onSelect, label = 'Component 1619', initialMode = Mode1619.Compact }: Component1619Props) {
  const [mode, setMode] = useState<Mode1619>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1619(18, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1619.Compact ? Mode1619.Expanded : Mode1619.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1619.Hidden) return null;

  return (
    <section className={classNames('component-1619', className, mode === Mode1619.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1619.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4858 id={id + '-4858'} depth={depth + 1} onSelect={onSelect} />
        <Component4859 id={id + '-4859'} depth={depth + 1} onSelect={onSelect} />
        <Component4860 id={id + '-4860'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
