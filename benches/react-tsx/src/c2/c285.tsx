import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component856 } from '../c8/c856';
import { Component857 } from '../c8/c857';
import { Component858 } from '../c8/c858';

interface Item285<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode285 { Compact, Expanded, Hidden }

export interface Component285Props extends BaseProps {
  label?: string;
  initialMode?: Mode285;
  children?: ReactNode;
}

function computeItems285(seed: number, size: number): Item285[] {
  const items: Item285[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 633) % 997 });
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

export function Component285({ id, depth, className, onSelect, label = 'Component 285', initialMode = Mode285.Compact }: Component285Props) {
  const [mode, setMode] = useState<Mode285>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems285(633, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode285.Compact ? Mode285.Expanded : Mode285.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode285.Hidden) return null;

  return (
    <section className={classNames('component-285', className, mode === Mode285.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode285.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component856 id={id + '-856'} depth={depth + 1} onSelect={onSelect} />
        <Component857 id={id + '-857'} depth={depth + 1} onSelect={onSelect} />
        <Component858 id={id + '-858'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
