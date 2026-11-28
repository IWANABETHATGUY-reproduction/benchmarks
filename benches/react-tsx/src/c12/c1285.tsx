import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3856 } from '../c38/c3856';
import { Component3857 } from '../c38/c3857';
import { Component3858 } from '../c38/c3858';

interface Item1285<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1285 { Compact, Expanded, Hidden }

export interface Component1285Props extends BaseProps {
  label?: string;
  initialMode?: Mode1285;
  children?: ReactNode;
}

function computeItems1285(seed: number, size: number): Item1285[] {
  const items: Item1285[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 522) % 997 });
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

export function Component1285({ id, depth, className, onSelect, label = 'Component 1285', initialMode = Mode1285.Compact }: Component1285Props) {
  const [mode, setMode] = useState<Mode1285>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1285(522, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1285.Compact ? Mode1285.Expanded : Mode1285.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1285.Hidden) return null;

  return (
    <section className={classNames('component-1285', className, mode === Mode1285.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1285.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3856 id={id + '-3856'} depth={depth + 1} onSelect={onSelect} />
        <Component3857 id={id + '-3857'} depth={depth + 1} onSelect={onSelect} />
        <Component3858 id={id + '-3858'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
