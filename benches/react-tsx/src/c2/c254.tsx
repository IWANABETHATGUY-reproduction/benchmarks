import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component763 } from '../c7/c763';
import { Component764 } from '../c7/c764';
import { Component765 } from '../c7/c765';

interface Item254<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode254 { Compact, Expanded, Hidden }

export interface Component254Props extends BaseProps {
  label?: string;
  initialMode?: Mode254;
  children?: ReactNode;
}

function computeItems254(seed: number, size: number): Item254[] {
  const items: Item254[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 96) % 997 });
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

export function Component254({ id, depth, className, onSelect, label = 'Component 254', initialMode = Mode254.Compact }: Component254Props) {
  const [mode, setMode] = useState<Mode254>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems254(96, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode254.Compact ? Mode254.Expanded : Mode254.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode254.Hidden) return null;

  return (
    <section className={classNames('component-254', className, mode === Mode254.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode254.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component763 id={id + '-763'} depth={depth + 1} onSelect={onSelect} />
        <Component764 id={id + '-764'} depth={depth + 1} onSelect={onSelect} />
        <Component765 id={id + '-765'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
