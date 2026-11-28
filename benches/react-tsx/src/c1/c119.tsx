import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component358 } from '../c3/c358';
import { Component359 } from '../c3/c359';
import { Component360 } from '../c3/c360';

interface Item119<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode119 { Compact, Expanded, Hidden }

export interface Component119Props extends BaseProps {
  label?: string;
  initialMode?: Mode119;
  children?: ReactNode;
}

function computeItems119(seed: number, size: number): Item119[] {
  const items: Item119[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 869) % 997 });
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

export function Component119({ id, depth, className, onSelect, label = 'Component 119', initialMode = Mode119.Compact }: Component119Props) {
  const [mode, setMode] = useState<Mode119>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems119(869, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode119.Compact ? Mode119.Expanded : Mode119.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode119.Hidden) return null;

  return (
    <section className={classNames('component-119', className, mode === Mode119.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode119.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component358 id={id + '-358'} depth={depth + 1} onSelect={onSelect} />
        <Component359 id={id + '-359'} depth={depth + 1} onSelect={onSelect} />
        <Component360 id={id + '-360'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
