import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1225 } from '../c12/c1225';
import { Component1226 } from '../c12/c1226';
import { Component1227 } from '../c12/c1227';

interface Item408<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode408 { Compact, Expanded, Hidden }

export interface Component408Props extends BaseProps {
  label?: string;
  initialMode?: Mode408;
  children?: ReactNode;
}

function computeItems408(seed: number, size: number): Item408[] {
  const items: Item408[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 917) % 997 });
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

export function Component408({ id, depth, className, onSelect, label = 'Component 408', initialMode = Mode408.Compact }: Component408Props) {
  const [mode, setMode] = useState<Mode408>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems408(917, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode408.Compact ? Mode408.Expanded : Mode408.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode408.Hidden) return null;

  return (
    <section className={classNames('component-408', className, mode === Mode408.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode408.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1225 id={id + '-1225'} depth={depth + 1} onSelect={onSelect} />
        <Component1226 id={id + '-1226'} depth={depth + 1} onSelect={onSelect} />
        <Component1227 id={id + '-1227'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
