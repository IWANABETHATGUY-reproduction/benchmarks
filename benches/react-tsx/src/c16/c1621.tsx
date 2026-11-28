import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4864 } from '../c48/c4864';
import { Component4865 } from '../c48/c4865';
import { Component4866 } from '../c48/c4866';

interface Item1621<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1621 { Compact, Expanded, Hidden }

export interface Component1621Props extends BaseProps {
  label?: string;
  initialMode?: Mode1621;
  children?: ReactNode;
}

function computeItems1621(seed: number, size: number): Item1621[] {
  const items: Item1621[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 908) % 997 });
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

export function Component1621({ id, depth, className, onSelect, label = 'Component 1621', initialMode = Mode1621.Compact }: Component1621Props) {
  const [mode, setMode] = useState<Mode1621>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1621(908, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1621.Compact ? Mode1621.Expanded : Mode1621.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1621.Hidden) return null;

  return (
    <section className={classNames('component-1621', className, mode === Mode1621.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1621.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4864 id={id + '-4864'} depth={depth + 1} onSelect={onSelect} />
        <Component4865 id={id + '-4865'} depth={depth + 1} onSelect={onSelect} />
        <Component4866 id={id + '-4866'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
